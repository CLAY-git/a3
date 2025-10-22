config.eventcfg = {
    //取消按钮
    out_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=out_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state == '2') {
                JxHint.alert("订单已完成不允许取消"); //已取消的不允许生成委外退货单
                return false;
            }
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip42); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	
	 //取消按钮
    return_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state != '3') {
                JxHint.alert(jx.project.tip134); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },

    //生成委外物料出库单
    createEtMatOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外物料出库单,打开委外物料出库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_out';
                var pageParam = {
                    pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=createEtMatOut';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            if (fyj_out_state == '2') {
                JxHint.alert(jx.project.tip138); //已完成的不允许生成委外入库单
                return false;
            }
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip139); //已取消的不允许生成委外入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);

    },

    //生成委外物料退货单
    createEtMatBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外物料出库单,打开委外物料出库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_back';
                var pageParam = {
                    pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_fyj_entrust_order_out_det&eventcode=createEtMatBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_out_det__fyj_det_id');
            var fyj_out_state = records[i].get('v_fyj_entrust_order_out_det__fyj_out_state');
            var fyj_yet_num = records[i].get('v_fyj_entrust_order_out_det__fyj_yet_num');
            if (fyj_out_state == '3') {
                JxHint.alert(jx.project.tip140); //已取消的不允许生成委外物料退货单
                return false;
            }
            if (fyj_yet_num <= 0) {
                JxHint.alert("已领料数量小于或等于0，不允许生成"); //已出库数小于或等于0，不允许生成
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
};

config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;
    
     event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)||Ext.isEmpty(retData.data) || retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
         if(retData.destFunId == 'fyj_entrust_mat_out_det'){
            params = 'funid=fyj_entrust_mat_out_det&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=upPrice';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
     });
};
var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_entrust_order_out_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'25\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_entrust_order_out_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
