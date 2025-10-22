Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_create_type = Jxstar.findComboData('fyj_create_type');

	var cols = [
	{col:{header:'仓库名称', width:100, sortable:true}, field:{name:'fyj_product_pd_det__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:167, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:175, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:170, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:180, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_pd_det__fyj_unit',type:'string'}},
	{col:{header:'库位名称', width:221, sortable:true}, field:{name:'fyj_product_pd_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:146, sortable:true}, field:{name:'fyj_product_pd_det__fyj_batch_code',type:'string'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_store_num',type:'float'}},
	{col:{header:'盘点数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_pd_num',type:'float'}},
	{col:{header:'差异数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_diff_num',type:'float'}},
	{col:{header:'备注', width:200, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_det_memo',type:'string'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_location_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_pd_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd_det__fyj_invalid_date',type:'date'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_det_id',type:'string'}},
	{col:{header:'盘点单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_pd_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_location_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_product_id',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_store_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__src_id',type:'string'}},
	{col:{header:'生成类型', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_create_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_create_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_create_type.length; i++) {
				if (Datafyj_create_type[i][0] == value)
					return Datafyj_create_type[i][1];
			}
		}}, field:{name:'fyj_product_pd_det__fyj_create_type',type:'string'}},
	{col:{header:'是否盘点', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__is_scan',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_product_barcode',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_house_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pd_det'
	};
	
	
	config.eventcfg = {
    dataImportParam: function() {
        var pg = JxUtil.getParentGrid(this.grid);
        var records = pg.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var house_id = records[0].get('fyj_product_pd__fyj_house_id');
        var pd_state = records[0].get('fyj_product_pd__fyj_pd_state');
        if(pd_state == '2'){
            JxHint.alert(jx.project.tip97);//该盘点正在盘点中，不能导入
            return;
        }
        var options = {
            whereSql: 'fyj_product_store.fyj_house_id = ?',
            whereValue: house_id,
            whereType: 'string'
        };
        return options;
    },
    pcSetPdNum: function() {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var data = record.data;
        var keyid = data.fyj_product_pd_det__fyj_det_id;
        var fyj_use_sn = data.fyj_product_pd_det__fyj_use_sn;
        if(fyj_use_sn == '1'){
            JxHint.alert(jx.project.tip98);//此货品开启了序列号管理，请扫描序列号
            return false;
        }
        this.create_Window(keyid);
    },
    create_Window: function(keyid) {
		var Form = new Ext.form.FormPanel({
			id: 'node_delivery_form',
			style: 'padding:20px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
               {xtype:'numberfield', fieldLabel:jx.project.tip99, name:'fyj_product_pd_det__fyj_pd_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'80%', maxLength:22},
			]
		});
		//添加缺省值
		var form = Form.getForm();
			
		var self = this;
	//创建对话框
		var win = new Ext.Window({
			title:	jx.project.tip100,
			layout:'fit',
			width:600,
			height:220,
			resizable: false,
			modal: true,
			closeAction:'close',
			items:[Form],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exe_Check(keyid,form);
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    exe_Check: function(keyid,form) {	
		var self = this;
		var fyj_pd_num = form.findField('fyj_product_pd_det__fyj_pd_num').getValue();
		if(fyj_pd_num==null || fyj_pd_num==''){
			JxHint.alert(jx.project.tip101);//请填写正确的盘点数量!
			return false;
		}
        if(parseFloat(fyj_pd_num)<0){
            JxHint.alert(jx.project.tip101);//请填写正确的盘点数量!
			return false;
        }
		var params = 'funid=fyj_product_pd_det&eventcode=pcSetPdNum&keyid='+ keyid +'&fyj_pd_num='+fyj_pd_num;
		var endcall = function(data) {
			//重新加载数据
			self.grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	},
    //查看序列号
    showCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var data = record.data;
        var src_id = data.fyj_product_pd_det__fyj_det_id;
        var fyj_det_id = data.fyj_product_pd_det__fyj_det_id;
        var fyj_use_sn = data.fyj_product_pd_det__fyj_use_sn;
        var fyj_product_id = data.fyj_product_pd_det__fyj_product_id;
        var fyj_batch_code = data.fyj_product_pd_det__fyj_batch_code;
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pg = JxUtil.getParentGrid(self.grid,true);
        var records = pg.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_auditing = records[0].get('fyj_product_pd__fyj_auditing');
        var fyj_pd_id = records[0].get('fyj_product_pd__fyj_pd_id');
        window.main_id = fyj_pd_id;
        window.auditing = fyj_auditing;
        window.src_id = fyj_det_id;
        window.grid = self.grid;
        window.fyj_product_id = fyj_product_id;
        window.fyj_batch_code = fyj_batch_code;
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
		var where_type = 'string';
		var where_value = src_id;
        //加载数据
		var hdcall = function(grid) {
			//设置外键值与目标功能ID
			grid.destGrid = self.grid;
			//删除GRID的自定义参数
			grid.on('beforedestroy', function(gp){
				gp.destSrcdetId = null;		delete gp.destSrcdetId;
				gp.destSrcId = null;		delete gp.destSrcId;
				gp.destGrid = null;			delete gp.destGrid;
   				gp = null;
				return true;
			});	
			//显示数据
			JxUtil.delay(500, function(){
                grid.fkValue = src_id;
				Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
			});
		};

		//打开&显示序列号
		var define = Jxstar.findNode('fyj_order_sn_pd');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
}
		
	return new Jxstar.GridNode(config);
}