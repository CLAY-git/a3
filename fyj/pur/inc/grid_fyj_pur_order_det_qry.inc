config.eventcfg = {
    createPurIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_in';
                var pageParam = {
                    
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: '',
                    isQuery:'1',
                    pageType: 'grid',
                    showType: 'form'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=createPurIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '2') {
                JxHint.alert(jx.project.tip12); //已完成的不允许生成入库单
                return false;
            }
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip13); //已取消的不允许生成入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createPurBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var back_where_sql = data.back_where_sql;
            //有生成入库单,打开入库单页面
            if (back_where_sql && back_where_sql != '') {
                var nodeId = 'fyj_pur_back';
                var pageParam = {
                    whereSql: back_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=createPurBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var yet_num = records[i].get('v_fyj_pur_order_det__fyj_yet_num');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip14); //已取消的不允许生成退货单
                return false;
            }
            if (parseFloat(yet_num) <= 0) {
                JxHint.alert(jx.project.tip15); //需入库后才允许退货
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    cancel: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function () {
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=fyj_pur_order_det_qry&eventcode=cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip16); //不能重复进行取消操作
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
        var params = 'funid=fyj_pur_order_det_qry&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_pur_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_pur_order_det__fyj_sales_state');
            if (sales_state != '3') {
                JxHint.alert(jx.project.tip134); //未取消的数据不能撤回取消
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_pur_order_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'1\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_pur_order_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
