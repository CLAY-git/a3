config.eventcfg = {
    //取消按钮
    cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_det&eventcode=cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_det__fyj_det_id');
            var entrust_state = records[i].get('v_fyj_entrust_order_det__fyj_entrust_state');
            if (entrust_state == '2') {
                JxHint.alert("订单已完成不允许取消"); //已取消的不允许生成委外退货单
                return false;
            }
            if (entrust_state == '3') {
                JxHint.alert(jx.project.tip42); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	
	return_cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=v_fyj_entrust_order_det&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_det__fyj_det_id');
            var entrust_state = records[i].get('v_fyj_entrust_order_det__fyj_entrust_state');
            if (entrust_state == '2') {
                JxHint.alert("订单已完成不允许取消"); //已取消的不允许生成委外退货单
                return false;
            }
            if (entrust_state != '3') {
                JxHint.alert(jx.project.tip134); //不能重复进行取消操作
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },

    //生成委外入库单
    createEntrustIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外入库单,打开委外入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_in';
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
        var params = 'funid=v_fyj_entrust_order_det&eventcode=createEntrustIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_det__fyj_det_id');
            var entrust_state = records[i].get('v_fyj_entrust_order_det__fyj_entrust_state');
            if (entrust_state == '2') {
                JxHint.alert(jx.project.tip135); //已完成的不允许生成委外入库单
                return false;
            }
            if (entrust_state == '3') {
                JxHint.alert("已取消的不允许生成委外入库单"); //已取消的不允许生成委外入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },

    //生成委外退货单
    createEntrustBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成委外退货单,打开委外退货单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_back';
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
        var params = 'funid=v_fyj_entrust_order_det&eventcode=createEntrustBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_entrust_order_det__fyj_det_id');
            var fyj_yet_num = records[i].get('v_fyj_entrust_order_det__fyj_yet_num');
            var entrust_state = records[i].get('v_fyj_entrust_order_det__fyj_entrust_state');
            if (fyj_yet_num <= 0) {
                JxHint.alert(jx.project.tip41); //已出库数小于或等于0，不允许生成
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_entrust_order_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'25\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_entrust_order_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
