Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_customer_account = Jxstar.findComboData('fyj_customer_account');
	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'类型', width:67, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_customer_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_customer_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_customer_account.length; i++) {
				if (Datafyj_customer_account[i][0] == value)
					return Datafyj_customer_account[i][1];
			}
		}}, field:{name:'v_sales_items__account_type',type:'string'}},
	{col:{header:'是否对账', width:73, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'v_sales_items__fyj_is_account',type:'string'}},
	{col:{header:'出库单号', width:156, sortable:true}, field:{name:'v_sales_items__fyj_out_code',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_sales_items__fyj_edit_date',type:'date'}},
	{col:{header:'订单号', width:148, sortable:true}, field:{name:'v_sales_items__fyj_order_code',type:'string'}},
	{col:{header:'出库来源单号', width:170, sortable:true}, field:{name:'v_sales_items__fyj_out_src_code',type:'string'}},
	{col:{header:'客户名称', width:153, sortable:true}, field:{name:'v_sales_items__fyj_customer_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'v_sales_items__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'v_sales_items__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:131, sortable:true}, field:{name:'v_sales_items__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:180, sortable:true}, field:{name:'v_sales_items__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:134, sortable:true}, field:{name:'v_sales_items__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_sales_items__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:35, sortable:true}, field:{name:'v_sales_items__fyj_unit',type:'string'}},
	{col:{header:'出库数量', width:84, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales_items__fyj_out_num',type:'float'}},
	{col:{header:'单价', width:73, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales_items__fyj_price',type:'float'}},
	{col:{header:'金额', width:63, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales_items__fyj_money',type:'float'}},
	{col:{header:'出库库位名称', width:100, sortable:true}, field:{name:'v_sales_items__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'v_sales_items__fyj_batch_code',type:'string'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales_items__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_sales_items__fyj_not_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'v_sales_items__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'v_sales_items__fyj_edit_dept',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'v_sales_items__fyj_customer_code',type:'string'}},
	{col:{header:'出库库位编码', width:100, sortable:true, hidden:true}, field:{name:'v_sales_items__fyj_location_code',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_house_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_sales_userid',type:'string'}},
	{col:{header:'出库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_location_id',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_out_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_order_det_id',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_customer_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_det_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_order_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_product_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_sales_items__fyj_edit_userid',type:'string'}},
	{col:{header:'出库来源id', width:100, sortable:true, hidden:true}, field:{name:'v_sales_items__fyj_out_src_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_sales_items'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('afterimport', function (e, retData) {
        var e = retData.srcgrid;
        if (retData.destFunId == 'fyj_account_flow_ext_det') {
            var params = "funid=fyj_account_flow_ext_det&eventcode=updateMainAccMoney&fyj_flow_id="+e.fkValue;
            var hdcall = function(data){
                var pform = JxUtil.getParentForm(e);
                pform.findField('fyj_account_flow__fyj_actually_money').osetValue(data.fyj_actually_money);
            }
            Request.postRequest(params, hdcall);
        }else if (retData.destFunId == 'fyj_expected_flow_off_ext_det') {
            var params = "funid=fyj_expected_flow_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.fkValue;
            var hdcall = function(data){
                var pform = JxUtil.getParentForm(e);
                pform.findField('fyj_expected_flow_off__fyj_toff_money').osetValue(data.fyj_actually_money);
            }
            Request.postRequest(params, hdcall);
        }
    });
}

config.eventcfg = {
    createAccount: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        var endcall = function (data) {
            //有生成采购单,打开采购单页面
            var nodeId = 'fyj_customer_account';
            var pageParam = {
                pageType: 'grid',
                whereSql: "fyj_customer_account.fyj_account_id in (" + data.id + ")",
                whereValue: '',
                whereType: '',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_sales_items&eventcode=createAccount';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_sales_items__fyj_det_id');
            var fyj_is_account = records[i].get('v_sales_items__fyj_is_account');
            if (fyj_is_account == '1') {
                JxHint.alert(jx.project.tip44); //已对账的销售明细，不允许再次对账
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
	createFlow: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        var endcall = function (data) {
            //有生成采购单,打开采购单页面
            var nodeId = 'fyj_account_flow';
            var pageParam = {
                pageType: 'grid',
                whereSql: "fyj_account_flow.fyj_flow_id in (" + data.id + ")",
                whereValue: '',
                whereType: '',
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=v_sales_items&eventcode=createFlow';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('v_sales_items__fyj_det_id');
        }
        Request.postRequest(params, endcall);
    }
}

var storeNumrenderTask2 = function (val, metaData, record) {
    var fyj_out_id = record.get('v_sales_items__fyj_out_id');
    var type = record.get('v_sales_items__account_type');
    if (type == '1') {
        type = '3';
    } else if (type == '2') {
        type = '4';
    }
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showAllOrder( \'' + type + '\',\'' + fyj_out_id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('v_sales_items__fyj_order_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOrder( \'3\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask3 = function (val, metaData, record) {
    var fyj_out_src_id = record.get('v_sales_items__fyj_out_src_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showOutPick( \'' + fyj_out_src_id + '\',\'2\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_sales_items__fyj_out_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    } else if (cols[i].field.name == 'v_sales_items__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    } else if (cols[i].field.name == 'v_sales_items__fyj_out_src_code') {
        cols[i].col.renderer = storeNumrenderTask3;
    }
}
		
	return new Jxstar.GridNode(config);
}