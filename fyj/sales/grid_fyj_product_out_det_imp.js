Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'出库单号', width:137, sortable:true}, field:{name:'fyj_product_out__fyj_out_code',type:'string'}},
	{col:{header:'订单号', width:135, sortable:true}, field:{name:'fyj_product_out_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:133, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:135, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:122, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:123, sortable:true}, field:{name:'fyj_product_out_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:68, sortable:true}, field:{name:'fyj_product_out_det__fyj_unit',type:'string'}},
	{col:{header:'*出库数量', width:119, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_out_num',type:'float'}},
	{col:{header:'*单价', width:78, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_price',type:'float'}},
	{col:{header:'出库金额', width:143, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out_det__fyj_money',type:'float'}},
	{col:{header:'出库库位编码', width:147, sortable:true, hidden:true}, field:{name:'fyj_product_out_det__fyj_location_code',type:'string'}},
	{col:{header:'出库库位名称', width:135, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_product_out_det.fyj_location_id;fyj_product_out_det.fyj_location_name;fyj_product_out_det.fyj_location_code;", "whereSql":"fyj_base_house.fyj_house_type in ('1','2') and fyj_base_house.fyj_house_id like concat (?,'%')", "whereValue":"{fyj_product_out__fyj_house_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_out_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_out_det_imp_editgrid');
			}
		})}, field:{name:'fyj_product_out_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:134, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_product_out_det__fyj_batch_code',type:'string'}},
	{col:{header:'批号管理', width:112, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_product_out_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:110, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_product_out_det__fyj_use_sn',type:'string'}},
	{col:{header:'是否对账', width:115, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_product_out_det__fyj_is_account',type:'string'}},
	{col:{header:'备注', width:265, sortable:true}, field:{name:'fyj_product_out_det__fyj_det_memo',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_order_det_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_det_id',type:'string'}},
	{col:{header:'出库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_location_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_order_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_product_id',type:'string'}},
	{col:{header:'出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out_det__fyj_out_id',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_auditing',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_edit_dept',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_customer_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_house_name',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out__fyj_total_money',type:'float'}},
	{col:{header:'备注', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_memo',type:'string'}},
	{col:{header:'客户地址', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_out__fyj_customer_address',type:'string'}},
	{col:{header:'已收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out__fyj_yet_money',type:'float'}},
	{col:{header:'未收款金额', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_out__fyj_not_money',type:'float'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out__fyj_audit_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out__fyj_edit_userid',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out__fyj_customer_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out__fyj_edit_deptid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out__fyj_house_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_out__fyj_sales_userid',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_out_det__fyj_invalid_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_out_det_imp'
	};
	
	config.param.substat = true;

	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_product_out_det__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_product_out_det__fyj_out_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showAllOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_out_det__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
    if (cols[i].field.name == 'fyj_product_out__fyj_out_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}
}
		
	return new Jxstar.GridNode(config);
}