Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'订单状态', width:81, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'v_fyj_sales_order_det__fyj_sales_state',type:'string'}},
	{col:{header:'货品编码', width:127, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_product_code',type:'string'}},
	{col:{header:'订单号', width:131, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_order_code',type:'string'}},
	{col:{header:'货品名称', width:201, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:151, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_product_size',type:'string'}},
	{col:{header:'客户名称', width:165, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_customer_code',type:'string'}},
	{col:{header:'单位', width:50, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_unit',type:'string'}},
	{col:{header:'单价', width:70, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_price',type:'float'}},
	{col:{header:'销售数量', width:83, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_order_num',type:'float'}},
	{col:{header:'金额', width:68, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_money',type:'float'}},
	{col:{header:'未下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_not_work_num',type:'float'}},
	{col:{header:'已下生产数', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_yet_work_num',type:'float'}},
	{col:{header:'已出货数量', width:85, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_yet_num',type:'float'}},
	{col:{header:'未出货数量', width:93, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_not_num',type:'float'}},
	{col:{header:'可出货数', width:97, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_use_num',type:'float'}},
	{col:{header:'未开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_invoice_not_money',type:'float'}},
	{col:{header:'已开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_invoice_yet_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_fyj_sales_order_det__fyj_not_money',type:'float'}},
	{col:{header:'预计交货日期', width:144, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_sales_order_det__fyj_delivery_date',type:'date'}},
	{col:{header:'默认仓库', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_house_name',type:'string'}},
	{col:{header:'完结日期', width:126, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_sales_order_det__fyj_finish_date',type:'date'}},
	{col:{header:'业务员', width:122, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:131, sortable:true}, field:{name:'v_fyj_sales_order_det__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_fyj_sales_order_det__fyj_edit_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_edit_userid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_edit_deptid',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_order_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_det_id',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_house_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_customer_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_product_id',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_use_shelf',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_shelf_life',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_product_barcode',type:'string'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'规格', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_product_type',type:'string'}},
	{col:{header:'自制', width:100, sortable:true, hidden:true}, field:{name:'v_fyj_sales_order_det__fyj_is_work',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sales_order_det_qry'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}