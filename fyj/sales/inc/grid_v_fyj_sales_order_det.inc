config.eventcfg = {
    createPurOrder: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成采购单,打开采购单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_order';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createPurOrder';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '2') {
                JxHint.alert(jx.project.tip35); //已完成的不允许生成采购单
                return false;
            }
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip35); //已取消的不允许采购入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createProductIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成产成品入库,打开产成品入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_product_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createProductIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '2') {
                JxHint.alert(jx.project.tip36); //已完成的不允许生成产成品入库单
                return false;
            }
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip37); //已取消的不允许生成产成品入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createProductOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成产成品入库,打开产成品入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_product_out';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createProductOut';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '2') {
                JxHint.alert(jx.project.tip38); //已完成的不允许生成销售出库单
                return false;
            }
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip39); //已取消的不允许生成销售出库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createSalesBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成销售出库,打开销售出库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_sales_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createSalesBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var fyj_yet_num = records[i].get('v_fyj_sales_order_det__fyj_yet_num');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip40); //已取消的不允许生成销售退货单
                return false;
            }
            if (fyj_yet_num <= 0) {
                JxHint.alert(jx.project.tip41); //已出库数小于或等于0，不允许生成
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	createSalesInvoice: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var where_sql = data.where_sql;
            //有生成销售出库,打开销售出库单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_sales_order_invoice';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createSalesInvoice';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var fyj_invoice_not_money = records[i].get('v_fyj_sales_order_det__fyj_invoice_not_money');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip40); //已取消的不允许生成销售退货单
                return false;
            }
            if (fyj_invoice_not_money <= 0) {
                JxHint.alert(jx.project.tip192); //无待开票订单，不能执行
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
        var params = 'funid=fyj_sales_order_det_qry&eventcode=cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '3') {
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
        var params = 'funid=fyj_sales_order_det_qry&eventcode=return_cancel';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state != '3') {
                JxHint.alert(jx.project.tip134); //未取消的数据不能撤回取消
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createWork: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var where_sql = data.where_sql;
            //有生成销售出库,打开销售出库单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_order';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        }
        //发送请求
        var params = 'funid=fyj_sales_order_det_qry&eventcode=createWork';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_fyj_sales_order_det__fyj_det_id');
            var sales_state = records[i].get('v_fyj_sales_order_det__fyj_sales_state');
            if (sales_state == '3') {
                JxHint.alert(jx.project.tip132); //该销售明细已取消，不能执行
                return false;
            }
            var fyj_not_work_num = parseFloat(records[i].get('v_fyj_sales_order_det__fyj_not_work_num'));
            if (fyj_not_work_num <= 0) {
                JxHint.alert(jx.project.tip133); //该销售明细已全部下生产，不能执行
                return false;
            }

        }
        Request.postRequest(params, endcall);
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || Ext.isEmpty(retData.data) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if (retData.destFunId == 'fyj_work_order') {
            params = 'funid=fyj_work_order&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=importWorkOrder';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_fyj_sales_order_det__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'3\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_fyj_sales_order_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
